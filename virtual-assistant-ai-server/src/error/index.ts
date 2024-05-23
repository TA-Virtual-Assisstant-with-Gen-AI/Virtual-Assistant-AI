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
