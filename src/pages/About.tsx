import React from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton
} from '@ionic/react';
import './About.css'; // <-- import CSS, don't put CSS here

const About: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>About</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding about-content">
        <div className="about-text">
          <h2>About This App</h2>
          <p>
            This Ionic React app demonstrates:
            <ul>
              <li>Navigation between pages</li>
              <li>Capacitor Preferences storage</li>
              <li>Displaying a product list</li>
              <li>Custom CSS styling</li>
            </ul>
          </p>
          <IonButton expand="block" color="secondary" routerLink="/home">
            Back to Home
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default About;
