export class Transaction {
    constructor(
      public fromAccount: string,
      public toAccount: string,
      public amount: number
    ) {}
  }