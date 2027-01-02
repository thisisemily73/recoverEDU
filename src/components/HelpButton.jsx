import { Link } from 'react-router-dom'

// Floating "Get help now" button. It's in App.jsx, so it shows on every page.
// It goes to the "Need help now?" section on the home page (/#help) from anywhere.
// Later, point it at the Get help page.
function HelpButton() {
  return (
    <Link to={{ pathname: '/', hash: '#help' }} className="help-fab">
      <svg
        className="help-fab__icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      Get help now
    </Link>
  )
}

export default HelpButton
