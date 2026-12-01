export interface ListIntegrationSupabaseProjectsItem {
	/** The project ref (`abcdefghijklmnopqrst`): its id in the Management API and its subdomain. */
	ref: string;
	name: string;
	region?: string | null;
	organizationId?: string | null;
	/** Supabase's own status (ACTIVE_HEALTHY, INACTIVE, ...). Only an active project can be synced. */
	status?: string | null;
}
export function ListIntegrationSupabaseProjectsItemFromJSON(json: any): ListIntegrationSupabaseProjectsItem {
	return ListIntegrationSupabaseProjectsItemFromJSONTyped(json, false);
}
export function ListIntegrationSupabaseProjectsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSupabaseProjectsItem {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'name': json['name'],
		'region': json['region'] ?? undefined,
		'organizationId': json['organizationId'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function ListIntegrationSupabaseProjectsItemToJSON(value?: ListIntegrationSupabaseProjectsItem | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'name': value.name,
		'region': value.region,
		'organizationId': value.organizationId,
		'status': value.status,
	};
}
