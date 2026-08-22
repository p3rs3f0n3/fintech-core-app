import { InvalidPropValueError } from '../exceptions/DomainError';
import { Decimal } from 'decimal.js';
import { Transaction, TransactionProps } from './Transaction copy';

export type AccountStatus = "ACTIVE" | "FROZEN";

export interface AccountProps {
    id: string;
    accountNumber: string;
    balance: Decimal;
    userId: string;
    status: AccountStatus;
    createdAt: Date;
}

export class Account {
    private readonly props: AccountProps;

    protected constructor(props: AccountProps) {
        this.props = props;
    }

    public static create(props: AccountProps, p0: string): Account {
        
        // El balance inicial de la cuenta no debe ser cero
        if (props.balance.absoluteValue().equals(0)) {
            throw new InvalidPropValueError(`La cuenta ${props.accountNumber} no puede tener un balance inicial de cero.`);
        }

        // El Id del usuario debe existir y no puede ser vacío
        if (!props.userId || props.userId.trim() === "") {
            throw new InvalidPropValueError(`El Id del usuario ${props.userId} no puede estar vacío.`);
        }

        return new Account(props);
    }

    public static validateAmmount(props: TransactionProps, errorMessage: string): void {
        if (props.ammount.lte(0)) {
          throw new InvalidPropValueError(errorMessage);
        }
    }

    get id(): string { return this.props.id; }
    get accountNumber(): string { return this.props.accountNumber; }
    get balance(): Decimal { return this.props.balance; }
    get userId(): string { return this.props.userId; }
    get status(): string { return this.props.status; }
    get createdAt(): Date { return this.props.createdAt; }

}

// ==========================================
// SUBCLASES (Extensiones del Dominio)
// ==========================================

export interface DepositProps extends AccountProps {
    amount: Decimal;
}

export class Deposit extends Account {
    private readonly amount: Decimal;

    private constructor(props: DepositProps) {
        super(props);
        this.amount = props.amount;
    }

    public static create(props: DepositProps): Deposit {
        Account.create(props, "El monto del depósito debe ser mayor que cero.");
        return new Deposit(props);
    }

    get amountAccount(): Decimal { return this.amount; }
}

export interface withdrawalProps extends AccountProps {
    amount: Decimal;
}

export interface freezeProps extends AccountProps {
    amount: Decimal;
}