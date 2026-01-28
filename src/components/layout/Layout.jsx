import { Footer } from "../widgets";
import styles from "./Layout.module.less";

export const Layout = ({ children }) => {
  return (
    <div className={styles.layout}>
      {children}
      <Footer />
    </div>
  );
};
