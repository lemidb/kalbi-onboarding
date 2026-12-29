/** A problem with a message that is safe to show. `field` names the input to fix, if there is one. */
export class AccountError extends Error {
  constructor(message, field = "") {
    super(message);
    this.field = field;
  }
}
