import * as cdk from 'aws-cdk-lib/core';
import { Template } from 'aws-cdk-lib/assertions';
import * as CdkLearningDay16 from '../lib/cdk-learning-day16-stack';

test('IAMロールが2つ作られる', () => {
   const app = new cdk.App();
     // WHEN
   const stack = new CdkLearningDay16.CdkLearningDay16Stack(app, 'MyTestStack');
     // THEN
   const template = Template.fromStack(stack);
   template.resourceCountIs('AWS::IAM::Role', 3);
});