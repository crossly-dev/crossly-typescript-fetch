import { exists, mapValues } from '../../runtime.ts';
import {
  TeamMemberStoreResponseDataAccess,
  TeamMemberStoreResponseDataAccessFromJSON,
  TeamMemberStoreResponseDataAccessFromJSONTyped,
  TeamMemberStoreResponseDataAccessToJSON,
} from './TeamMemberStoreResponseDataAccess.ts';
import {
  TeamMemberStoreResponseDataCeiling,
  TeamMemberStoreResponseDataCeilingFromJSON,
  TeamMemberStoreResponseDataCeilingFromJSONTyped,
  TeamMemberStoreResponseDataCeilingToJSON,
} from './TeamMemberStoreResponseDataCeiling.ts';
import {
  TeamMemberStoreResponseDataMember,
  TeamMemberStoreResponseDataMemberFromJSON,
  TeamMemberStoreResponseDataMemberFromJSONTyped,
  TeamMemberStoreResponseDataMemberToJSON,
} from './TeamMemberStoreResponseDataMember.ts';
import {
  TeamMemberStoreResponseDataStore,
  TeamMemberStoreResponseDataStoreFromJSON,
  TeamMemberStoreResponseDataStoreFromJSONTyped,
  TeamMemberStoreResponseDataStoreToJSON,
} from './TeamMemberStoreResponseDataStore.ts';

export interface TeamMemberStoreResponseData {
  member: TeamMemberStoreResponseDataMember;
  store: TeamMemberStoreResponseDataStore;
  access?: TeamMemberStoreResponseDataAccess | null;
  canEdit: boolean;
  ceiling?: TeamMemberStoreResponseDataCeiling | null;
}

export function TeamMemberStoreResponseDataFromJSON(json: any): TeamMemberStoreResponseData {
  return TeamMemberStoreResponseDataFromJSONTyped(json, false);
}

export function TeamMemberStoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'member': TeamMemberStoreResponseDataMemberFromJSON(json['member']),
    'store': TeamMemberStoreResponseDataStoreFromJSON(json['store']),
    'access': !exists(json, 'access') ? undefined : TeamMemberStoreResponseDataAccessFromJSON(json['access']),
    'canEdit': json['canEdit'],
    'ceiling': !exists(json, 'ceiling') ? undefined : TeamMemberStoreResponseDataCeilingFromJSON(json['ceiling']),
  };
}

export function TeamMemberStoreResponseDataToJSON(value?: TeamMemberStoreResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'member': TeamMemberStoreResponseDataMemberToJSON(value.member),
    'store': TeamMemberStoreResponseDataStoreToJSON(value.store),
    'access': TeamMemberStoreResponseDataAccessToJSON(value.access),
    'canEdit': value.canEdit,
    'ceiling': TeamMemberStoreResponseDataCeilingToJSON(value.ceiling),
  };
}

