import styles from '../styles/Home.module.css'
import imagemCampus from '../assets/IFRN_Pau_dos_Ferros.jpg'
import { Routes, Route, Link } from "react-router-dom";

function Home() {
    return (
        <div className={styles.home}>
            <section className={styles.homeContent}>
                <h1 className={styles.title}>Transformando vidas através da educação</h1>
                <h2 className={styles.subtitle}>Ensino médio técnico, graduação e pós-graduação públicos e de qualidade.</h2>
            </section>

            <section className={styles.about}>
                    <div className={styles.aboutText}>
                        <h2 className={styles.aboutTitle}>Sobre o campus</h2>
                        <p>Inaugurado para expandir a rede de ensino federal no interior do Rio Grande do Norte, o 
                        Campus Pau dos Ferros é referência em ensino, pesquisa e extensão.</p>
                        <p>Nossa estrutura conta com laboratórios modernos, biblioteca, complexo esportivo e um corpo 
                        docente altamente qualificado.</p>
                    </div>
            </section>

            <section className={styles.status}>
                <div className={styles.statusItems}>
                    <img src={imagemCampus} alt="Imagem do IFRN campus Pau dos Ferros" />
                    <div className={styles.statusP}>
                        <p>15+ Anos de atuação</p>
                        <p>1000+ Alunos atendidos</p>
                    </div>
                </div>
            </section>

            <section className={styles.courses}>
                <h3 className={styles.coursesTitle}>Conheça nossos cursos:</h3>
                <div className={styles.coursesGrid}>
                    <Link className={styles.link} to="/informatica">Informática</Link>
                    <Link className={styles.link} to="/alimentos">Alimentos</Link>
                    <Link className={styles.link} to="/apicultura">Apicultura</Link>    
                </div>
            </section>
        </div>
    )
}

export default Home