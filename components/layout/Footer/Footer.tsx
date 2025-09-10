import React from 'react'

function Footer() {
  return (
    <footer className="bg-backgroundHeader footer sm:footer-horizontal footer-center  text-forgroundHeader p-4">
        <p>Copyright © {new Date().getFullYear()} - All right reserved by Our Academy</p>
    </footer>
  )
}

export default Footer