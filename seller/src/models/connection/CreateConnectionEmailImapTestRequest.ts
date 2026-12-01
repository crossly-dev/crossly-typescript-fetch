import { exists, mapValues } from '../../runtime.ts';
export interface CreateConnectionEmailImapTestRequest {
  host: string;
  port?: number;
  username: string;
  password: string;
}

export function CreateConnectionEmailImapTestRequestFromJSON(json: any): CreateConnectionEmailImapTestRequest {
  return CreateConnectionEmailImapTestRequestFromJSONTyped(json, false);
}

export function CreateConnectionEmailImapTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapTestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'host': json['host'],
    'port': !exists(json, 'port') ? undefined : json['port'],
    'username': json['username'],
    'password': json['password'],
  };
}

export function CreateConnectionEmailImapTestRequestToJSON(value?: CreateConnectionEmailImapTestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'host': value.host,
    'port': value.port,
    'username': value.username,
    'password': value.password,
  };
}

