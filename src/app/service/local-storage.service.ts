import { Injectable } from '@angular/core';
import { Client } from '../model/user.model';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private storageKey = 'crudClient';

  constructor() {}

  getClient(): Client[] {
    const client = localStorage.getItem(this.storageKey);
    return client ? JSON.parse(client) : [];
  }

  addClient(client: Client): void {
    const clientes = this.getClient();
    client.id = this.generateId(clientes);
    clientes.push(client);
    localStorage.setItem(this.storageKey, JSON.stringify(clientes));
  }

  getClientById(id: number): Client | null {
    const clients: Client[] = JSON.parse(
      localStorage.getItem(this.storageKey) || '[]'
    );
    return clients.find((client) => client.id === id) || null;
  }

  updateClient(editingIndex: number, updatedClient: Client): void {
    const clients: Client[] = JSON.parse(
      localStorage.getItem(this.storageKey) || '[]'
    );
    const index = clients.findIndex((client) => client.id === updatedClient.id);
    if (index !== -1) {
      clients[index] = updatedClient;
      localStorage.setItem(this.storageKey, JSON.stringify(clients));
    }
  }

  deleteClient(index: number): void {
    const users = this.getClient();
    users.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  private generateId(users: Client[]): number {
    return users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1;
  }
}
