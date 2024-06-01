export class CustomError extends Error {
    constructor(message: string) {
      super(message);
      this.name = this.constructor.name;
    }
}
  
export class NotFoundError extends CustomError {
    constructor(resource: string) {
        super(`${resource} not found`);
    }
}
  
export class BadRequestError extends CustomError {
    constructor(message: string) {
      super(message);
    }
}
  
export class UnauthorizedError extends CustomError {
    constructor() {
      super("Unauthorized access");
    }
}

export class ValidationError extends CustomError {
    errors: Record<string, string>;
  
    constructor(errors: Record<string, string>) {
      super("Validation failed");
      this.errors = errors;
    }
}
  
export class DatabaseError extends CustomError {
    constructor(message: string) {
      super(`Database error: ${message}`);
    }
}
  
export class ServiceUnavailableError extends CustomError {
    constructor(message: string) {
        super(`Service error: ${message}`)
    }
}

type ErrorData = {
  /**
   * status for http status response
   */
  status: number,
  /**
   * code for documentations
   */
  code?: string,
  title?: string,
  description?: string,
  [x: string]: any
}

export class RequestError extends Error {
  public data: ErrorData

  /**
   * Error Constructor
   * @param message Error message, also parsed into `{ error: { message: '<msg_string>' } }` in body
   * @param data ErrorData
   */
  constructor(message: string, data: ErrorData) {
    super(message)
    this.name = 'RequestError'
    this.data = data
  }
}