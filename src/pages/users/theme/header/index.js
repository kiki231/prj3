import {memo} from "react";
import "./style.scss"
import { Link } from "react-router-dom";
const Header = () => {
    return (
        <div className="header-top">
            <div className="container">
                <div className="row">
                    <div className=" header-top-left">
                        fajnfnajf
                    </div>
                    <div className=" header-top-right">
                        <div className="menu-container">
                            <a href="/aboutus">Về Olodo</a>
                            <a href="/aboutus">Trở thành chủ xe</a>
                            <div className="vertical-line"><div></div></div>
                            <a href="/aboutus">Đăng kí</a>
                            <a href="/aboutus" className="btn">Đăng nhập</a>
                        </div>
                            
                        
                    </div>

                </div>
            </div>
        </div>
    );
};

export default memo(Header);