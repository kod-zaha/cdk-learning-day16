import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as iam from 'aws-cdk-lib/aws-iam';

export class CdkLearningDay16Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

      const provider = iam.OidcProviderNative.fromOidcProviderArn(this, 'Provider', 'arn:aws:iam::909672483542:oidc-provider/token.actions.githubusercontent.com');
      const principal = new iam.OpenIdConnectPrincipal(provider, {
        StringEquals: {
          'token.actions.githubusercontent.com:aud': 'sts.amazonaws.com',
          'token.actions.githubusercontent.com:sub': 'repo:kod-zaha@343278868/cdk-learning-day16@1514485781:pull_request'
        },
      });

      const role = new iam.Role(this, 'RoleForPrDiff', { 
        assumedBy: principal,
        description: 'Role for cdk diff on pull requests',
      });

      role.addToPolicy(new iam.PolicyStatement({
        actions: ['sts:AssumeRole'],
        resources: ['arn:aws:iam::909672483542:role/cdk-hnb659fds-lookup-role-909672483542-ap-northeast-1'],
      }));

      new cdk.CfnOutput(this, 'RoleArn', { value: role.roleArn},);

  }
}
