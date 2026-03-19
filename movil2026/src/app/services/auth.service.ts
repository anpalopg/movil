import { Injectable } from '@angular/core';
export {};
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 constructor(){}

  async getUserRoleByUid(uid: string): Promise<boolean> {
    try {
      const doc = await firebase.firestore().doc(`/userProfile/${uid}`).get();
      const data = doc.data();
      return !!data?.['isAdmin'];
    } catch {
      return false;
    }
  }

  async getUserRole(): Promise<boolean> {
    const user = firebase.auth().currentUser;
    if (!user) return false;
    return await this.getUserRoleByUid(user.uid);
  }

  async ensureUserProfile(uid: string, email: string | null): Promise<void> {
    try {
      const ref = firebase.firestore().doc(`/userProfile/${uid}`);
      const snap = await ref.get();
      if (snap.exists) return;
      await ref.set({
        email: email ?? '',
        isAdmin: false,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
    } catch {
      // Si las reglas no permiten leer/escribir el perfil, no rompemos el flujo de auth
    }
  }


  loginUser(email: string, password: string): Promise<firebase.auth.UserCredential> {
    return firebase.auth().signInWithEmailAndPassword(email, password);
  }


  async signUser(email: string, password: string): Promise<firebase.auth.UserCredential> {
    const credential = await firebase.auth().createUserWithEmailAndPassword(email, password);
    if (credential.user) {
      await this.ensureUserProfile(credential.user.uid, credential.user.email);
    }
    return credential;
  }


  resetPassword(email: string): Promise<void> {
    return firebase.auth().sendPasswordResetEmail(email);
  }


  logoutUser(): Promise<void> {
    return firebase.auth().signOut();

  }
}
