import './App.css';
import { ServiceCard } from './components/ServiceCard/ServiceCard';
import meusServicos from './mocks/meusServicos.json';
import * as Icons from 'react-icons/fi';

function App() {
  const filesServices = meusServicos.filter(servico => servico.category === 'Files');
  const mediaServices = meusServicos.filter(servico => servico.category === 'Media');
  const appsServices = meusServicos.filter(servico => servico.category === 'Apps');

  const renderCards = (listaDeServicos) => {
    return listaDeServicos.map((servico, index) => {
      const IconComponent = Icons[servico.iconName];
      return (
        <ServiceCard 
          key={index}
          category={servico.category}
          title={servico.title}
          description={servico.description}
          url={servico.url}
          icon={IconComponent}
        />
      );
    });
  };

  return (
    <div className="wrapper">
      <header className="app-header">
        <h1 className="main-title">Homelab</h1>
        <p className="sub-title">Your Self-Hosted Services Dashboard</p>
      </header>
      
      
      <main className="dashboard-layout">
        
        
        <section className="category-section">
          <h2 className="section-title">Files</h2>
          <div className="cards-row">
            {renderCards(filesServices)}
          </div>
        </section>

       
        <section className="category-section">
          <h2 className="section-title">Media</h2>
          <div className="cards-row">
            {renderCards(mediaServices)}
          </div>
        </section>

        <section className="category-section">
          <h2 className="section-title">Apps</h2>
          <div className="cards-row">
            {renderCards(appsServices)}
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;