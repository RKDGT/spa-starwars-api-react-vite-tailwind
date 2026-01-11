import type { Film, Person, Starship, Vehicle, Species } from '../types/swapi';

const BASE_URL = 'https://swapi.info/api';

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

export async function getFilms(): Promise<Film[]> {
  return fetchJson<Film[]>(`${BASE_URL}/films`);
}

export async function getFilm(id: number): Promise<Film> {
  return fetchJson<Film>(`${BASE_URL}/films/${id}`);
}

export async function getPerson(url: string): Promise<Person> {
  return fetchJson<Person>(url);
}

export async function getStarship(url: string): Promise<Starship> {
  return fetchJson<Starship>(url);
}

export async function getVehicle(url: string): Promise<Vehicle> {
  return fetchJson<Vehicle>(url);
}

export async function getSpecies(url: string): Promise<Species> {
  return fetchJson<Species>(url);
}

export async function getMultiplePeople(urls: string[]): Promise<Person[]> {
  return Promise.all(urls.map(url => getPerson(url)));
}

export async function getMultipleStarships(urls: string[]): Promise<Starship[]> {
  return Promise.all(urls.map(url => getStarship(url)));
}

export async function getMultipleVehicles(urls: string[]): Promise<Vehicle[]> {
  return Promise.all(urls.map(url => getVehicle(url)));
}

export async function getMultipleSpecies(urls: string[]): Promise<Species[]> {
  return Promise.all(urls.map(url => getSpecies(url)));
}
