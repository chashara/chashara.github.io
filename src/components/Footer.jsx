import { profile } from '../data'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">© {year} {profile.name}</div>
    </footer>
  )
}
