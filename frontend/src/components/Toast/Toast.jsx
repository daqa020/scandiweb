import { Component } from 'react';
import { createPortal } from 'react-dom';
import styles from './Toast.module.css';

class Toast extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hiding: false,
    };
    this.timer = null;
  }

  componentDidMount() {
    const duration = this.props.duration || 3000;
    this.timer = setTimeout(() => {
      this.dismiss();
    }, duration);
  }

  componentWillUnmount() {
    if (this.timer) clearTimeout(this.timer);
  }

  dismiss() {
    this.setState({ hiding: true });
    setTimeout(() => {
      if (this.props.onClose) {
        this.props.onClose();
      }
    }, 300);
  }

  render() {
    const { message, type = 'success' } = this.props;
    const { hiding } = this.state;

    const icon = type === 'success' ? '✓' : '✕';

    const toastClasses = [
      styles.toast,
      styles[type],
      hiding ? styles.hiding : '',
    ]
      .filter(Boolean)
      .join(' ');

    return createPortal(
      <div className={styles.container}>
        <div className={toastClasses}>
          <span className={styles.icon}>{icon}</span>
          <span className={styles.message}>{message}</span>
        </div>
      </div>,
      document.body
    );
  }
}

export default Toast;
