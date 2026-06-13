import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureDatalakeAnalyticsAccount implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Datalake Analytics Account',
                name: 'N8nDevAzureDatalakeAnalyticsAccount',
                icon: { light: 'file:./azure-datalake-analytics-account.png', dark: 'file:./azure-datalake-analytics-account.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Creates Azure Data Lake Analytics account management client.',
                defaults: { name: 'Azure Datalake Analytics Account' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureDatalakeAnalyticsAccountApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
