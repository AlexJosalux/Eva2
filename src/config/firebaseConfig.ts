import { initializeAuth ,getReactNativePersistence} from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBxhU0h_fWA_f-VCoJ_Ef1NbCpn5Z2JtKg",
  authDomain: "opinion-itsqmet.firebaseapp.com",
  projectId: "opinion-itsqmet",
  storageBucket: "opinion-itsqmet.firebasestorage.app",
  messagingSenderId: "869698959906",
  appId: "1:869698959906:web:09c6c4fc1fd86852a9e87b",
  databaseURL: "https://opinion-itsqmet-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const firebase = initializeApp(firebaseConfig);
export const auth = initializeAuth(firebase, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

//conexion a la base de datos en tiempo real
export const dbRealtime = getDatabase(firebase);

export const storage = getStorage(firebase);