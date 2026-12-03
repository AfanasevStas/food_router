import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import './Layout.css'

function Layout()
{
	return (
		<>
			<Header />
			<main className="content">
				<Outlet />
			</main>
			<Footer />
		</>
	)
}
export default Layout;