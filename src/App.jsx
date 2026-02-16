import React, { Component } from "react";
import "./App.css"

class App extends Component {
  constructor(props) {
    super(props);

    // Initialisation de l'état
    this.state = {
      person: {
        fullName: "Cristiano Ronaldo",
        bio: "Joueur de football professionnel",
        imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6BAL--e12gnbCn8Mam13biSbe2SLaxDwhWg&s",
        profession: "Footballeur"
      },
      show: false,      // afficher ou cacher le profil
      time: 0           // temps écoulé depuis le montage du composant
    };
  }

  /*
    Méthode pour basculer la valeur de show
  */
  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  /*
    Méthode du cycle de vie appelée après le premier rendu
  */
  componentDidMount() {
    // setInterval pour incrémenter le temps chaque seconde
    this.interval = setInterval(() => {
      this.setState({ time: this.state.time + 1 });
    }, 1000);
  }

  /* Méthode appelée avant la destruction du composant*/
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return (
      <div className="app-container">
        <div className="header">
          <h1 className="title">Profil Personne</h1>
          <p className="subtitle">Découvrez les détails du profil</p>
        </div>

        <div className="stats-section">
          <div className="stat-item">
            <span className="stat-label">Temps en ligne :</span>
            <span className="stat-value">{this.state.time}s</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Statut :</span>
            <span className="stat-value">{this.state.show ? "Visible" : "Caché"}</span>
          </div>
        </div>

        <button 
          className={`toggle-btn ${this.state.show ? "active" : ""}`}
          onClick={this.toggleShow}
        >
          {this.state.show ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {/* Affichage conditionnel du profil */}
        {this.state.show && (
          <div className="profile-card">
            <div className="profile-image-container">
              <img
                src={this.state.person.imgSrc}
                alt="profile"
                className="profile-image"
              />
            </div>
            <div className="profile-content">
              <h2 className="profile-name">{this.state.person.fullName}</h2>
              <p className="profile-bio">{this.state.person.bio}</p>
              <div className="profile-profession">
                <span className="label">Profession :</span>
                <span className="value">{this.state.person.profession}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default App;
