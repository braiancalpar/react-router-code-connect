import { Button } from "../../components/Button";
import { Logout } from "../Logout";
import styles from "./notfound.module.css";
import logo from "./robot-404.png";

export const NotFound = () => {
  return (
    <div>
      <main className={styles.main}>
        <h1>Erro 404</h1>
        <img className={styles.img} src={logo} alt="" />
        <p className={styles.msg}>Página não encontrada</p>
        <Button className={styles.btn} href="/auth/login">
          <p className={styles.btnp}>Voltar</p>
        </Button>
      </main>
    </div>
  );
};
