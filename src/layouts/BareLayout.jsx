import { Outlet, ScrollRestoration } from 'react-router-dom'

function BareLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}

export default BareLayout
