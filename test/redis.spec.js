'use strict';

const chai = require('chai');
chai.should();

const redis = require('../builders/redis');

describe('redis builder', () => {
  it('should include 6.2 in supported versions', () => {
    redis.config.supported.should.include('6.2');
  });

  it('should not treat 6 or 7 as legacy', () => {
    redis.config.legacy.should.not.include('6');
    redis.config.legacy.should.not.include('7');
  });

  it('should treat truly EOL versions as legacy', () => {
    redis.config.legacy.should.include.members(['7.0', '6.0', '5', '5.0', '4', '4.0', '2.8']);
  });
});
