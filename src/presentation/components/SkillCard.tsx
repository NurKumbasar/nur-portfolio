import type { SkillCategory } from '../../domain/entities/SkillCategory'
import { AppIcon, type AppIconName } from './AppIcons'

export function SkillCard(props: { category: SkillCategory; icon?: AppIconName }) {
  return (
    <div className="glass-card">
      <h3 className="icon-title">
        {props.icon && <AppIcon name={props.icon} size={18} />}
        {props.category.title}
      </h3>
      <div>
        {props.category.skills.map((skill) => (
          <span key={skill} className="tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
