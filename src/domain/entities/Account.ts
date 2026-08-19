
import { InvalidPropValueError} from '../exceptions/DomainError';
import { Decimal } from 'decimal.js';

export interface AccountProps {
  id: string;
  accountNumber: string;
  balance: Decimal;
  userId: string;
  status: AccountStatus;
  createdAt: Date;
}

export type AccountStatus = "ACTIVE" | "FROZEN";

export class Account {

    private readonly props: AccountProps;

    protected constructor(props: AccountProps) {
      this.props = props;
    }

    public static create(props: AccountProps): void {
      
      // El balance inicial de la cuenta no debe ser cero
      if (props.balance.absoluteValue().equals(0)) {
        throw new InvalidPropValueError(`La cuenta ${props.accountNumber} no puede tener un balance inicial de cero.`);
      }

      // El Id del usuario debe existir y no puede ser vacío
      if (!props.userId || props.userId.trim() === "") {
        throw new InvalidPropValueError(`El Id del usuario ${props.userId} no puede estar vacío.`);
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
