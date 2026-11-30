import { Cv } from '../models/cv';

/**
 * FakeCvs : données de secours affichées quand l'API est injoignable
 * (exigence de l'exercice 4).
 */
export const FAKE_CVS: Cv[] = [
  { id: 1, name: 'Garbaa', firstname: 'aziza', age: 22, cin: '01234567', job: 'etudiante', path: 'images/avatar1.svg' },
  { id: 2, name: 'el manaa', firstname: 'amira', age: 22, cin: '07654321', job: 'etudiante', path: 'images/avatar2.svg' },
  { id: 3, name: 'khlif', firstname: 'iheb', age: 30, cin: '11223344', job: 'Développeur Angular', path: 'images/avatar1.svg' },
  { id: 4, name: 'moussa', firstname: 'raslen', age: 28, cin: '22334455', job: 'Développeur React', path: 'images/avatar1.svg' },
  { id: 5, name: 'briki', firstname: 'islem', age: 35, cin: '33445566', job: 'Développeur Vue', path: 'images/avatar2.svg' },
  { id: 6, name: 'ghedir', firstname: 'belkis', age: 23, cin: '44556677', job: 'Développeur Node.js', path: 'images/avatar1.svg' },
  { id: 7, name: 'khadhraoui', firstname: 'ameni', age: 29, cin: '55667788', job: 'Développeur Python', path: 'images/avatar2.svg' },
];


