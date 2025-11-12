import {Route, Routes, Link} from "react-router";
import './styles/index.scss'
import {MainPageSuspense} from "./pages/MainPage/MainPage.async";
import {AboutPageSuspense} from "./pages/AboutPage/AboutPage.async";
import {useTheme} from "./theme/useTheme";
import {classNames} from "./helpers/classNames/classNames";

const App = () => {
    const {theme, toggleTheme} = useTheme()

    return (
        <div className={classNames('app', {}, [theme])}>
            <button onClick={toggleTheme}>Toggle theme</button>
            <Link to={'/'}>Главная</Link>
            <Link to={'/about'}>О сайте</Link>
            <Routes>
                    <Route path="/" element={<MainPageSuspense />} />
                    <Route path="/about" element={<AboutPageSuspense />} />
            </Routes>
        </div>
    );
};

export default App;