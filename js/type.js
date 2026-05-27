//var malarkey = require('malarkey');
var elem = document.querySelector('.malarkey');
var elem2 = document.querySelector('.undertext');
var opts = {
  typeSpeed: 50,
  deleteSpeed: 40,
  pauseDelay: 2000,
  loop: true,
  postfix: ''
};

malarkey(elem, opts)
  .type('Amrit.').pause(800).delete(100)
  .type(' a Senior Backend Engineer.').pause(1800).delete(100)
  .type(' a Distributed Systems Builder.').pause(1800).delete(100)
  .type(' a FinTech Engineering Lead.').pause(1800).delete(100)
  .type(' an API & Microservices Architect.').pause(1800).delete(100)
  .type(' an AI-Assisted Engineering Advocate.').pause(1800).delete(100)
  .type(' a Ruby on Rails & Golang Expert.').pause(1800).delete(100)
  .type(' a Systems Thinker.').pause(1800).delete(100)
  .type(' a Sports Fanatic.').pause(1800).delete(100)
  .type(' a Traveler.').pause(1800).delete(100)
  .type(' Amrit Raj.');

malarkey(elem2, opts)
  .pause(3000)
  .type(' and I build systems that scale to millions.');
