import styled from '@emotion/styled'

type ProjectBrandProps = {
  name: 'Neckington' | 'CarIsRD' | 'TurnoFlow' | 'StockPilot'
  compact?: boolean
}

const Brand = styled.span<{ compact: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ compact }) => compact ? '9px' : '14px'};
  color: var(--project-accent, #102c46);

  &[data-project='carisrd'] {
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 700;
    letter-spacing: -0.08em;
  }

  &[data-project='turnoflow'] {
    font-family: 'Archivo Variable', Arial, sans-serif;
    font-weight: 790;
    letter-spacing: -0.065em;
  }

  &[data-project='stockpilot'] {
    font-family: 'Courier New', monospace;
    font-weight: 800;
    letter-spacing: -0.1em;
  }

  &[data-project='neckington'] {
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 700;
    letter-spacing: -0.065em;
  }
`

const Mark = styled.span<{ compact: boolean }>`
  position: relative;
  display: grid;
  width: ${({ compact }) => compact ? '28px' : '42px'};
  height: ${({ compact }) => compact ? '28px' : '42px'};
  flex: 0 0 auto;
  place-items: center;
  border: 2px solid currentColor;
  color: inherit;

  [data-project='carisrd'] & {
    border-radius: 12px 4px 12px 4px;
  }

  [data-project='carisrd'] &::after {
    width: 45%;
    height: 45%;
    border-top: 2px solid currentColor;
    border-right: 2px solid currentColor;
    content: '';
    transform: rotate(45deg) translate(-2px, 2px);
  }

  [data-project='turnoflow'] & {
    border-radius: 50%;
  }

  [data-project='turnoflow'] &::after {
    width: 2px;
    height: 58%;
    background: currentColor;
    content: '';
    transform: translateY(-14%);
  }

  [data-project='turnoflow'] &::before {
    position: absolute;
    width: 42%;
    height: 2px;
    background: currentColor;
    content: '';
    transform: translate(18%, -14%) rotate(-35deg);
    transform-origin: left center;
  }

  [data-project='stockpilot'] & {
    border-radius: 3px;
    box-shadow: 5px 5px 0 currentColor;
  }

  [data-project='stockpilot'] &::after {
    width: 56%;
    height: 2px;
    background: currentColor;
    box-shadow: 0 6px 0 currentColor, 0 -6px 0 currentColor;
    content: '';
  }

  [data-project='neckington'] & {
    border-radius: 50% 50% 8px 8px;
  }

  [data-project='neckington'] &::before,
  [data-project='neckington'] &::after {
    position: absolute;
    bottom: 24%;
    width: 32%;
    height: 32%;
    border: 2px solid currentColor;
    border-radius: 50% 50% 4px 4px;
    content: '';
  }

  [data-project='neckington'] &::before { left: 13%; }
  [data-project='neckington'] &::after { right: 13%; }
`

const Name = styled.span<{ compact: boolean }>`
  font-size: ${({ compact }) => compact ? '1.28rem' : 'clamp(3rem, 8vw, 7.5rem)'};
  line-height: 0.88;
  white-space: nowrap;
`

export function ProjectBrand({ name, compact = false }: ProjectBrandProps) {
  return (
    <Brand data-project={name.toLowerCase()} compact={compact}>
      <Mark aria-hidden="true" compact={compact} />
      <Name compact={compact}>{name}</Name>
    </Brand>
  )
}
