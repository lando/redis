'use strict';

const chai = require('chai');
chai.should();

const redis = require('../builders/redis');

describe('redis builder', () => {
  it('should include current 8.x and 6.2 in supported versions', () => {
    redis.config.supported.should.include.members(['8.12', '8.10', '8.8', '8.2', '6.2']);
  });

  it('should not treat 6, 7, 8, or 8.2 as legacy', () => {
    redis.config.legacy.should.not.include('6');
    redis.config.legacy.should.not.include('7');
    redis.config.legacy.should.not.include('8');
    redis.config.legacy.should.not.include('8.2');
  });

  it('should treat truly EOL versions as legacy', () => {
    redis.config.legacy.should.include.members([
      '8.6', '8.4', '8.0', '7.0', '6.0', '5', '5.0', '4', '4.0', '2.8',
    ]);
  });
});
