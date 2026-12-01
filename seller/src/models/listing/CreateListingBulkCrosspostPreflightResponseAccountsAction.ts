import { exists, mapValues } from '../../runtime.ts';
/**
 * Set when the whole marketplace is blocked (not connected, logged out, a selling limit).
 */
export interface CreateListingBulkCrosspostPreflightResponseAccountsAction {
  kind: CreateListingBulkCrosspostPreflightResponseAccountsActionKindEnum;
  /**
   * The button: "Connect", "Log in", "Fix".
   */
  label: string;
  /**
   * One sentence for the row.
   */
  message: string;
  /**
   * Where the button goes in the web app (the seller app maps it to its own screen).
   */
  fixPath: string;
}

export enum CreateListingBulkCrosspostPreflightResponseAccountsActionKindEnum {
  Connect = 'connect',
  Login = 'login',
  Fix = 'fix'
}

export function CreateListingBulkCrosspostPreflightResponseAccountsActionFromJSON(json: any): CreateListingBulkCrosspostPreflightResponseAccountsAction {
  return CreateListingBulkCrosspostPreflightResponseAccountsActionFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostPreflightResponseAccountsActionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightResponseAccountsAction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'message': json['message'],
    'fixPath': json['fixPath'],
  };
}

export function CreateListingBulkCrosspostPreflightResponseAccountsActionToJSON(value?: CreateListingBulkCrosspostPreflightResponseAccountsAction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
    'message': value.message,
    'fixPath': value.fixPath,
  };
}

