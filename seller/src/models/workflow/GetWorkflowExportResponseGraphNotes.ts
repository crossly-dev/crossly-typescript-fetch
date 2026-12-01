export interface GetWorkflowExportResponseGraphNotes {
	id: string;
	text: string;
	position: { [key: string]: any; };
	size: { [key: string]: any; };
	color?: GetWorkflowExportResponseGraphNotesColorEnum;
}
export enum GetWorkflowExportResponseGraphNotesColorEnum {
	Yellow = 'yellow',
	Blue = 'blue',
	Green = 'green',
	Pink = 'pink',
	Purple = 'purple',
	Gray = 'gray'
}
export function GetWorkflowExportResponseGraphNotesFromJSON(json: any): GetWorkflowExportResponseGraphNotes {
	return GetWorkflowExportResponseGraphNotesFromJSONTyped(json, false);
}
export function GetWorkflowExportResponseGraphNotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowExportResponseGraphNotes {
	if (json == null) return json;
	return {
		'id': json['id'],
		'text': json['text'],
		'position': json['position'],
		'size': json['size'],
		'color': json['color'] ?? undefined,
	};
}
export function GetWorkflowExportResponseGraphNotesToJSON(value?: GetWorkflowExportResponseGraphNotes | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'text': value.text,
		'position': value.position,
		'size': value.size,
		'color': value.color,
	};
}
