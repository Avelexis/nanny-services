function Nannies() {
  return <h1>Nannies</h1>;
}

export default Nannies;
/* Hero section */

.hero {
  position: relative;

  display: grid;
  grid-template-columns: 1fr 1fr;

  width: calc(100% - 64px);
  height: calc(100vh - 64px);

  margin: 32px auto;

  overflow: hidden;
  border-radius: 30px;

  background-color: var(--color-primary, #103931);
}

/* Left content */

.heroContent {
  position: relative;
  z-index: 1;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;

  min-width: 0;
  color: #fff;
  display: flex;
  justify-content: center;
  padding-left: 96px;
}

.heroText {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.title {
  max-width: 517px;
  max-height: 140px;
  margin-bottom: 28px;
  font-weight: 500;
  font-size: 70px;
  line-height: 1;
  letter-spacing: -0.03em;
  color: #fbfbfb;
}

.description {
  max-width: 517px;
  max-height: 30px;
  margin-bottom: 64px;
  font-weight: 400;
  font-size: 28px;
  line-height: 1.07143;
  letter-spacing: -0.02em;
  color: #fbfbfb;
}

/* Get started button */

.getStartedButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 18px;

  min-width: 230px;
  height: 60px;
  padding: 18px 50px;

  border: 1px solid rgba(251, 251, 251, 0.4);
  border-radius: 30px;

  background-color: transparent;
  text-decoration: none;

  transition:
    background-color 200ms ease,
    border-color 200ms ease;

  font-weight: 500;
  font-size: 20px;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: #fbfbfb;
}

.getStartedButton:hover {
  background-color: rgb(255 255 255 / 12%);
  border-color: #fff;
}

.arrowIcon {
  display: flex;
  align-items: center;
  justify-content: center;

  color: #fbfbfb;
}

/* Hero image */

.heroImageWrapper {
  position: relative;

  width: 100%;
  height: 100%;
  min-width: 0;

  overflow: hidden;
}

.heroImage {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: fill;
  object-position: center;
}

/* Info Badge */

.infoBadge {
  position: absolute;
  right: 40px;
  bottom: 40px;
  z-index: 2;

  display: flex;
  align-items: center;
  gap: 16px;

  min-width: 284px;
  padding: 32px;

  border-radius: 20px;

  background-color: #fff;
  box-shadow: 0 8px 30px rgb(0 0 0 / 10%);
}

.badgeIcon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 54px;
  height: 54px;
  border-radius: 13px;
  color: #fff;
  background-color: var(--color-primary, #103931);
}

.badgeSvgIcon {
  width: 30px;
  height: 30px;
  stroke-width: 3px;
}

.badgeContent {
  display: flex;
  flex-direction: column;
  gap: 6px;

  font-weight: 400;
  font-size: 16px;
  color: rgba(17, 16, 28, 0.5);
}

.badgeDescription {
  color: #8a8a89;
  font-size: 14px;
  white-space: nowrap;
}

.badgeCount {
  font-weight: 700;
  font-size: 24px;
  color: #11101c;
}
:root {
  font-family: 'Inter', sans-serif;

  --font-family: 'Inter', sans-serif;

  color: #11101c;
  background-color: #fbfbfb;

  font-synthesis: none;
  text-rendering: optimizeLegibility;

  --color-primary: #103931;
  --color-primary-hover: #0e2f29;

  --color-background: #fbfbfb;
  --color-white: #ffffff;

  --color-text-primary: #11101c;
  --color-text-secondary: #8a8a89;

  --color-border: rgba(17, 16, 28, 0.1);

  --border-radius-small: 8px;
  --border-radius-medium: 16px;
  --border-radius-large: 30px;

  --transition: 250ms ease;
}
