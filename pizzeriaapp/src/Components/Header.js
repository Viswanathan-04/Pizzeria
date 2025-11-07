import logo from '../assets/PizzeriaLogo.png';
import { FaShoppingCart, FaSignInAlt, FaUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';


function Header() {
    const items = useSelector((state) => state.cart.items);
    const { isLoggedIn } = useSelector((state) => state.auth);

    return (
        <div className="navbar-lg container-fluid rounded-bottom-4 bg-black d-flex flex-row px-0 justify-content-between py-2 position-sticky top-0 left-0 z-1 shadow-lg">
            <div className='row mx-0 my-auto'>
                <Link to='/' className='col-md-5 text-decoration-none text-secondary d-flex flex-row justify-content-center gap-3'>
                    <div className='row'>
                        <p className='col-md-6 h4 my-auto hide-text'>Pizzeria</p>
                        <img src={logo} className='col-md-6' style={{width: '100px'}} alt='Pizzeria Logo'></img>
                    </div>
                </Link>
                <Link to='/order' className='col-md-2 fw-semibold text-decoration-none my-auto text-secondary py-2'>Order Pizza</Link>
                <Link to='/customize' className='col-md-2 fw-semibold text-decoration-none my-auto text-secondary py-2'>Build Your Pizza</Link>
                <Link to='/custom' className='col-md-2 fw-semibold text-decoration-none my-auto text-secondary py-2'>Customize Pizza</Link>
            </div>
            <div className='row mx-0'>
                <Link to="/cart" className='text-decoration-none my-auto col'>
                    <div className='cart-button btn-group bg-warning my-auto py-1 rounded-pill' role='group'>
                        <p className='my-auto m-2 p-2 text-light h6'>{items.length}</p>
                        <FaShoppingCart className='fs-5 text-light my-auto'/>
                        <button type="button" className="btn my-auto text-light fw-semibold">Cart</button>
                    </div>
                </Link>               
                <Link to='/login' className='col my-auto text-success text-decoration-none fs-5 text-center mx-auto'>{isLoggedIn === 'true' ? <FaUser/> : <FaSignInAlt/>}</Link>
            </div>
        </div>
    );
}

export default Header;