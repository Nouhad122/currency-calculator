import './NavigationBar.scss'
import { MdCurrencyExchange } from "react-icons/md";

const NavigationBar = () => {
  return (
    <nav>
      <MdCurrencyExchange size={24} />
      <h1>Currency Calculator</h1>
    </nav>
  )
}

export default NavigationBar
