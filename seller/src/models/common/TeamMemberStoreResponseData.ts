import { exists } from '../../runtime.ts';
import { TeamMemberStoreResponseDataAccess, TeamMemberStoreResponseDataAccessFromJSON, TeamMemberStoreResponseDataAccessToJSON } from './TeamMemberStoreResponseDataAccess.ts';
import { TeamMemberStoreResponseDataCeiling, TeamMemberStoreResponseDataCeilingFromJSON, TeamMemberStoreResponseDataCeilingToJSON } from './TeamMemberStoreResponseDataCeiling.ts';
import { TeamMemberStoreResponseDataMember, TeamMemberStoreResponseDataMemberFromJSON, TeamMemberStoreResponseDataMemberToJSON } from './TeamMemberStoreResponseDataMember.ts';
import { TeamMemberStoreResponseDataStore, TeamMemberStoreResponseDataStoreFromJSON, TeamMemberStoreResponseDataStoreToJSON } from './TeamMemberStoreResponseDataStore.ts';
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
	if (json == null) return json;
	return {
		'member': TeamMemberStoreResponseDataMemberFromJSON(json['member']),
		'store': TeamMemberStoreResponseDataStoreFromJSON(json['store']),
		'access': !exists(json, 'access') ? undefined : TeamMemberStoreResponseDataAccessFromJSON(json['access']),
		'canEdit': json['canEdit'],
		'ceiling': !exists(json, 'ceiling') ? undefined : TeamMemberStoreResponseDataCeilingFromJSON(json['ceiling']),
	};
}
export function TeamMemberStoreResponseDataToJSON(value?: TeamMemberStoreResponseData | null): any {
	if (value == null) return value;
	return {
		'member': TeamMemberStoreResponseDataMemberToJSON(value.member),
		'store': TeamMemberStoreResponseDataStoreToJSON(value.store),
		'access': TeamMemberStoreResponseDataAccessToJSON(value.access),
		'canEdit': value.canEdit,
		'ceiling': TeamMemberStoreResponseDataCeilingToJSON(value.ceiling),
	};
}
