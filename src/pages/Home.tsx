import React, { useEffect, useState } from 'react';
import './Home.css';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonList,
  IonItem
} from '@ionic/react';
import { Preferences } from '@capacitor/preferences';
import data from '../data/items.json';

interface Item {
  id: number;
  title: string;
  desc: string;
}

const Home: React.FC = () => {
  const [username, setUsername] = useState<string>('');

  useEffect(() => {
    const loadUsername = async () => {
      const { value } = await Preferences.get({ key: 'username' });
      if (value) setUsername(value);
    };
    loadUsername();
  }, []);

  const saveUsername = async () => {
    await Preferences.set({ key: 'username', value: 'Nur Syafiq' });
    const { value } = await Preferences.get({ key: 'username' });
    setUsername(value || '');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding home-content">
        <div className="welcome-section">
          <h2>Welcome {username || 'to My App'}!</h2>
          <IonButton expand="block" color="secondary" routerLink="/about">
            Go to About
          </IonButton>
          <IonButton expand="block" color="tertiary" onClick={saveUsername}>
            Save Username
          </IonButton>
        </div>

        <div className="products-section">
          <h3>Products List</h3>
          <IonList>
            {data.map((item: Item) => (
              <IonItem key={item.id} className="product-item">
                <strong>{item.title}</strong>: {item.desc}
              </IonItem>
            ))}
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
