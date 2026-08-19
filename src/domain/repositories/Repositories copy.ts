//Hecho en la clase

import { Transaction } from "../entities/Transaction";
import { User } from "../entities/User";
import { Account } from "../entities/Account";

export interface UserRepository {
  save(user: User): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;

  //Inactivar usuarios?
  inactivateUser(id: string): Promise<void>; //faltaría estatus en la entidad User

  //buscar usuarios por estatus, por fecha de creación, por nombre, por correo electrónico?
  findByStatus(status: string): Promise<User[]>;  //faltaría estatus en la entidad User
  findByCreationDateRange(startDate: Date, endDate: Date): Promise<User[]>;
  findByFullName(fullName: string): Promise<User[]>;
  findByEmailDomain(domain: string): Promise<User[]>;
}

export interface AccountRepository {
  // TODO: Define methods for account repository
  save(account: Account): Promise<Account>;
  findById(id: string): Promise<Account | null>;
  findByUserId(userId: string): Promise<Account[]>;
  findByAccountNumber(accountNumber: string): Promise<Account | null>;
  findByStatus(status: string): Promise<Account[]>;
  findByCreationDateRange(startDate: Date, endDate: Date): Promise<Account[]>;
}

export interface TransactionRepository {
  findById(id: string): Promise<Transaction | null>;
  findByAccountId(accountId: string): Promise<Transaction[]>;
  save(transaction: Transaction): Promise<Transaction>;

  //buscar transacción por fecha, por estado, por tipo de transacción?
  findByStatus(status: string): Promise<Transaction[]>;
  findByDateRange(startDate: Date, endDate: Date): Promise<Transaction[]>;
  findByType(type: string): Promise<Transaction[]>;
}