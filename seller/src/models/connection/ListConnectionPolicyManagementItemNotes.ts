import { exists, mapValues } from '../../runtime.ts';
export interface ListConnectionPolicyManagementItemNotes {
  message: string;
  presetId?: string | null;
  /**
   * e.g. 'adopted' | 'diverged' | 'synced' | 'error'.
   */
  state?: string | null;
  /**
   * The marketplace's id of the policy/profile the note is about.
   */
  platformPolicyId?: string | null;
  at?: string | null;
}

export function ListConnectionPolicyManagementItemNotesFromJSON(json: any): ListConnectionPolicyManagementItemNotes {
  return ListConnectionPolicyManagementItemNotesFromJSONTyped(json, false);
}

export function ListConnectionPolicyManagementItemNotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionPolicyManagementItemNotes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'message': json['message'],
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'platformPolicyId': !exists(json, 'platformPolicyId') ? undefined : json['platformPolicyId'],
    'at': !exists(json, 'at') ? undefined : json['at'],
  };
}

export function ListConnectionPolicyManagementItemNotesToJSON(value?: ListConnectionPolicyManagementItemNotes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'message': value.message,
    'presetId': value.presetId,
    'state': value.state,
    'platformPolicyId': value.platformPolicyId,
    'at': value.at,
  };
}

