import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LocaleProvider } from '../../application/state/LocaleContext'
import { LinkGuard } from './LinkGuard'

function renderLink() {
  render(
    <LocaleProvider store={{ getSavedLocale: () => 'tr', saveLocale: () => {} }}>
      <LinkGuard>
        <a href="https://www.github.com/example">GitHub</a>
      </LinkGuard>
    </LocaleProvider>,
  )
  fireEvent.click(screen.getByRole('link', { name: 'GitHub' }))
}

describe('LinkGuard', () => {
  afterEach(() => vi.restoreAllMocks())

  it('gitmeden önce adresi gösterip sorar; vazgeçince açmaz', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null)
    renderLink()
    expect(screen.getByRole('alertdialog')).toHaveTextContent('github.com/example')

    fireEvent.click(screen.getByRole('button', { name: 'Vazgeç' }))
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(open).not.toHaveBeenCalled()
  })

  it('onaylayınca yeni sekmede açar', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null)
    renderLink()
    fireEvent.click(screen.getByRole('button', { name: 'Evet, aç' }))
    expect(open).toHaveBeenCalledWith('https://www.github.com/example', '_blank', 'noopener,noreferrer')
  })
})
