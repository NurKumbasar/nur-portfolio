import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ContentProvider } from '../../application/state/ContentProvider'
import { LocaleProvider } from '../../application/state/LocaleContext'
import { fakeContent } from '../../test/fakes'
import { Desktop } from './Desktop'

function renderDesktop(reply = vi.fn().mockResolvedValue('sahte cevap')) {
  render(
    <LocaleProvider store={{ getSavedLocale: () => 'tr', saveLocale: () => {} }}>
      <ContentProvider repository={fakeContent}>
        <Desktop messageSender={{ send: async () => {} }} chatService={{ reply }} />
      </ContentProvider>
    </LocaleProvider>,
  )
  return reply
}

const open = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

function ask(question: string) {
  const input = screen.getByRole('textbox', { name: "Libra'ya sorun" })
  fireEvent.change(input, { target: { value: question } })
  fireEvent.submit(input.closest('form')!)
}

describe('Desktop', () => {
  it('açılışta yolculuk görünür, sekmeyle içerik değişir', () => {
    renderDesktop()
    expect(screen.getByRole('region', { name: 'Yolculuğum' })).toBeInTheDocument()

    open('Projeler')
    expect(screen.getByRole('region', { name: 'Projeler' })).toHaveTextContent('Açıklama')
    expect(screen.queryByRole('region', { name: 'Yolculuğum' })).not.toBeInTheDocument()
  })

  it('sekme değişince yazılan form korunur', () => {
    renderDesktop()
    open('İletişim')
    fireEvent.change(screen.getByRole('textbox', { name: 'Konu' }), { target: { value: 'taslak' } })
    open('Projeler')
    open('İletişim')
    expect(screen.getByRole('textbox', { name: 'Konu' })).toHaveValue('taslak')
  })

  it('diller Yolculuğum sekmesinde, eğitimin altında', () => {
    renderDesktop()
    expect(screen.getByRole('region', { name: 'Yolculuğum' })).toContainElement(
      screen.getByRole('heading', { level: 3, name: 'Diller' }),
    )
  })

  it('gezinme isteğinde sekmeyi açar, sohbet servisine gitmez', () => {
    const reply = renderDesktop()
    ask('projeleri göster')
    expect(screen.getByRole('region', { name: 'Projeler' })).toBeInTheDocument()
    expect(screen.getByRole('log')).toHaveTextContent('Projeler sağda açıldı.')
    expect(reply).not.toHaveBeenCalled()
  })

  it('soruda ilgili sekmeyi açar ve servisin cevabını gösterir', async () => {
    const reply = renderDesktop()
    open('İletişim')
    ask("Nur'un deneyimleri neler?")
    expect(screen.getByRole('region', { name: 'Yolculuğum' })).toBeInTheDocument()
    expect(await screen.findByText('sahte cevap')).toBeInTheDocument()
    expect(screen.getByRole('log')).toHaveTextContent("Nur'un deneyimleri neler?")
    expect(reply).toHaveBeenCalledTimes(1)
  })
})
