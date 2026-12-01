/** The viewer's application, if any. */
export interface GetWorldWorkMineResponseDataOpenJobsMyApplication {
	id: string;
	status: string;
}
export function GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSON(json: any): GetWorldWorkMineResponseDataOpenJobsMyApplication {
	return GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSONTyped(json, false);
}
export function GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataOpenJobsMyApplication {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
	};
}
export function GetWorldWorkMineResponseDataOpenJobsMyApplicationToJSON(value?: GetWorldWorkMineResponseDataOpenJobsMyApplication | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
	};
}
