import React from 'react'
import styles from '../styles/Courses.module.css'

function Apicultura() {
  return (
    <div className={styles.page}>
      <section className={styles.Intro}>
        <h1 className={styles.title}>Apicultura</h1>
        <p className={styles.introP}>
          Formação focada na criação de abelhas, produção e beneficiamento de mel, própolis e derivados, alinhando
          preservação ambiental e desenvolvimento sustentável.
        </p>
      </section>

      <section className={styles.About}>
        <h2 className={styles.aboutTitle}>Sobre o curso</h2>
        <p className={styles.aboutP}>
          O curso Técnico em Apicultura prepara o aluno para gerenciar apiários, realizar o manejo correto das colmeias
          e processar produtos apícolas. O curso é um forte pilar para a economia e biodiversidade da região do Semiárido.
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
        <h2 className={styles.studyAreaTitle}>Principais áreas de estudos</h2>
        <ul>
          <li>
            <h3>Manejo de Apiários</h3>
            <p>Instalação de colmeias, povoamento, captura de enxames e nutrição das abelhas.</p>
          </li>
          <li>
            <h3>Sanidade Apícola</h3>
            <p>Prevenção e controle de pragas e doenças que afetam as colônias.</p>
          </li>
          <li>
            <h3>Tecnologia de Produtos Apícolas</h3>
            <p>Extração, beneficiamento e embalagem de mel, cera, própolis, pólen e geleia real.</p>
          </li>
          <li>
            <h3>Flora Apícola e Meio Ambiente</h3>
            <p>Estudo das plantas locais para pastejo das abelhas e polinização agrícola.</p>
          </li>
        </ul>
      </section>

      <section className={styles.Atuacao}>
        <h2 className={styles.atuacaoTitle}>Onde o Profissional Pode Atuar</h2>
        <p className={styles.atuacaoP}>Ao se formar, o técnico em informática pode atuar em:</p>
        <ul>
          <li>Propriedades rurais e empresas especializadas em produção apícola e meliponicultura.</li>
          <li>Entrepostos de mel e agroindústrias de beneficiamento de produtos da colmeia.</li>
          <li>Cooperativas de produtores rurais e associações apícolas.</li>
          <li>Prestação de assistência técnica e consultoria a pequenos e médios produtores.</li>
          <li>Projetos de preservação ambiental e polinização assistida na agricultura.</li>
        </ul>
      </section>

      <section className={styles.Infra}>
        <h2 className={styles.infraTitle}>Infraestrutura do campus</h2>
        <p className={styles.infraP}>
          O campus conta com apiário de ensino e pesquisa, além de laboratórios e entreposto para extração e análise de
          mel, onde os estudantes realizam o manejo seguro com equipamentos de proteção individual (EPIs).
        </p>
      </section>
    </div>
  )
}

export default Apicultura   