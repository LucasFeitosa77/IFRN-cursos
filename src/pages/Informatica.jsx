import React from 'react'
import styles from '../styles/Courses.module.css'

function Informatica() {
  return (
    <div className={styles.info}>
      <section className={styles.Intro}>
        <h1 className={styles.title}>Informática</h1>
        <p className={styles.introP}>
          Formação completa que une as disciplinas do Ensino Médio ao aprendizado
          prático de desenvolvimento de software, manutenção de computadores e redes de computadores.
        </p>
      </section>

      <section className={styles.About}>
        <h2 className={styles.aboutTitle}>Sobre o curso</h2>
        <p className={styles.aboutP}>
          O Campus Pau dos Ferros conta com laboratórios de informática equipados para as aulas práticas de programação, 
          redes e hardware, além de salas climatizadas e acesso à internet para desenvolvimento dos projetos dos alunos.
        </p>
      </section>


      <section className={styles.Info}>
        <h2>Informações do curso:</h2>
        <div className={styles.infoGrid}>
          <div>
            <h3>Modalidade</h3>
            <p>Presencial - Integrado</p>
          </div>
          <div>
            <h3>Duração</h3>
            <p>4 anos (Ensino Médio + Técnico)</p>
          </div>
          <div>
            <h3>Turno</h3>
            <p>Matutino / Vespertino</p>
          </div>
          <div>
            <h3>Forma de Ingressos</h3>
            <p>Exame de Seleção (Edital IFRN)</p>
          </div>
        </div>
      </section>

      <section className={styles.StudyArea}>
        <h2 className={styles.studyAreaTitle}>Principais áreas de estudo</h2>
        <ul>
          <li>
            <h3>Lógica e Algoritmos</h3>
            <p>Fundamentos da programação, estruturas de dados e resolução de problemas.</p>
          </li>
          <li>
            <h3>Desenvolvimento Web e Mobile</h3>
            <p>Criação de sites, sistemas web e aplicativos utilizando tecnologias modernas (HTML, CSS, JavaScript e frameworks).</p>
          </li>
          <li>
            <h3>Banco de Dados</h3>
            <p>Modelagem, criação e gerenciamento de bancos de dados relacionais para armazenar informações de sistemas.</p>
          </li>
          <li>
            <h3>Redes e Manutenção</h3>
            <p>Montagem e manutenção de computadores, além de configuração e arquitetura de redes locais.</p>
          </li>
        </ul>
      </section>

      <section className={styles.Atuacao}>
        <h2 className={styles.atuacaoTitle}>Onde o Profissional Pode Atuar</h2>
        <p className={styles.atuacaoP}>Ao se formar, o técnico em informática pode atuar em:</p>
        <ul>
          <li>Empresas de desenvolvimento de software e startups de tecnologia.</li>
          <li>Departamentos de TI em empresas públicas e privadas.</li>
          <li>Suporte técnico e manutenção de equipamentos e redes.</li>
          <li>Atuação autônoma como freelancer no desenvolvimento web e criação de soluções digitais.</li>
          <li>Continuidade dos estudos em cursos superiores na área de Computação e Tecnologia.</li>
        </ul>
      </section>

      <section className={styles.Infra}>
        <h2 className={styles.infraTitle}>Infraestrutura do campus</h2>
        <p className={styles.infraP}>
          O curso Técnico em Informática do IFRN Campus Pau dos Ferros tem como objetivo 
          formar profissionais capazes de compreender, projetar, desenvolver e manter sistemas 
          de informação, além de prestar suporte a infraestruturas de TI.
        </p>
        <p className={styles.infraP}>
          Durante os 4 anos de formação, os estudantes desenvolvem o raciocínio lógico, a criatividade 
          para solução de problemas e o trabalho em equipe, preparando-se tanto para o mercado de 
          trabalho quanto para o ensino superior.
        </p>
      </section>
    </div>
  )
}

export default Informatica