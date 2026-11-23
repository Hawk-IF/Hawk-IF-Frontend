// Value Objects
import type Email from "@domain/valueObjects/Email";

export interface IAuthRespository {
    me(): Promise<void>;
    login(email: Email, password: string): Promise<void>;
    loginWithSuap(accessCode: string): Promise<void>;
    loginAnyUser(email: Email): Promise<void>;
    refresh(): Promise<void>;
    logout(): Promise<void>;
}