import { FC } from 'react';
import Modal from '../../../components/Modal';

const NotAdmin: FC = () => {

    return (
        <Modal
            modalText='Chỉ quản trị viên mới được đăng nhập,vui lòng trở lại'
            navigatePage='/'
            modalBtn='Trở lại giao diện!'
        />
    )
}

export default NotAdmin;