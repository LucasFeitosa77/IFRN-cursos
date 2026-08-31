import React from 'react'
import styles from '../styles/Courses.module.css'

function Alimentos() {
  return (
    <div className={styles.page}>
      <section className={styles.Intro}>
        <h1 className={styles.title}>Alimentos</h1>
        <p className={styles.introP}>
          Formação que capacita o estudante para atuar no processamento, controle de qualidade, conservação e
          desenvolvimento de produtos alimentícios, unindo a prática industrial ao ensino médio.
        </p>
      </section>

      <section className={styles.About}>
        <h2 className={styles.aboutTitle}>Sobre o curso</h2>
        <p className={styles.aboutP}>
          O curso Técnico em Alimentos aborda as transformações físicas, químicas e microbiológicas dos alimentos. Os
          alunos aprendem técnicas de higienização, análise sensorial, armazenamento e rotulagem, focando no aproveitamento sustentável das matérias-primas regionais.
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
            <h3>Microbiologia e Química de Alimentos</h3>
            <p>Estudo dos microrganismos, composição dos alimentos e reações químicas no processamento.</p>
          </li>
          <li>
            <h3>Tecnologia de Carnes, Leites e Vegetais</h3>
            <p>Práticas de fabricação de derivados como queijos, embutidos, doces e conservas.</p>
          </li>
          <li>
            <h3>Controle de Qualidade e Higiene</h3>
            <p>Aplicação de normas sanitárias e vigilância para garantir alimentos seguros.</p>
          </li>
          <li>
            <h3>Análise Sensorial e Embalagens</h3>
            <p>Avaliação de sabor, aroma e textura, além da escolha de embalagens adequadas.</p>
          </li>
        </ul>
      </section>

      <section className={styles.Atuacao}>
        <h2 className={styles.atuacaoTitle}>Onde o Profissional Pode Atuar</h2>
        <p className={styles.atuacaoP}>Ao se formar, o técnico em informática pode atuar em:</p>
        <ul>
          <li>Indústrias de alimentos e bebidas (processamento, laticínios, frigoríficos e conservas).</li>
          <li>Laboratórios de controle de qualidade e análise de alimentos.</li>
          <li>Cozinhas industriais, supermercados, padarias e agroindústrias.</li>
          <li>Órgãos de fiscalização sanitária e consultoria em boas práticas de fabricação.</li>
          <li>Empreendedorismo no desenvolvimento de novos produtos alimentícios artesanais ou industriais.</li>
        </ul>
      </section>

      <section className={styles.Infra}>
        <h2 className={styles.infraTitle}>Infraestrutura do campus</h2>
        <p className={styles.infraP}>
          O Campus Pau dos Ferros dispõe de usinas piloto e laboratórios equipados para aulas práticas de microbiologia, química e processamento vegetal e animal. A estrutura permite aos alunos
          vivenciar o ambiente real da produção industrial com normas de segurança.
        </p>
      </section>
    </div>
  )
}

export default Alimentos