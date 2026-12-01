import { exists, mapValues } from '../../runtime.ts';
export interface ListIntegrationSupabaseProjectsItem {
  /**
   * The project ref (`abcdefghijklmnopqrst`): its id in the Management API and its subdomain.
   */
  ref: string;
  name: string;
  region?: string | null;
  organizationId?: string | null;
  /**
   * Supabase's own status (ACTIVE_HEALTHY, INACTIVE, ...). Only an active project can be synced.
   */
  status?: string | null;
}

export function ListIntegrationSupabaseProjectsItemFromJSON(json: any): ListIntegrationSupabaseProjectsItem {
  return ListIntegrationSupabaseProjectsItemFromJSONTyped(json, false);
}

export function ListIntegrationSupabaseProjectsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSupabaseProjectsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'name': json['name'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'organizationId': !exists(json, 'organizationId') ? undefined : json['organizationId'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function ListIntegrationSupabaseProjectsItemToJSON(value?: ListIntegrationSupabaseProjectsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'name': value.name,
    'region': value.region,
    'organizationId': value.organizationId,
    'status': value.status,
  };
}

