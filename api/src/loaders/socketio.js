const EventEmitter = require('events').EventEmitter
const emitter = new EventEmitter();
const { validateTokenSocketio } = require('../api/middlewares/auth');
module.exports = ({ server }) => {
    const io = require('socket.io')(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
            // allowedHeaders: ["my-custom-header"],
            credentials: true,
        },
    });


    let isFirst = true;

    try {
        io.on('connection', async function (socket) {
            const res = await validateTokenSocketio(socket.handshake.auth.token);
            if (res.status && res.__cuser?._id) {
                socket.join(res.__cuser._id?.toString());
            }

            if(isFirst){
                emitter.removeAllListeners();
                emitter.on('request-meeting', function (userid, message) {
                    io.sockets.to(userid.toString()).emit('request-meeting', message);
                });
                emitter.on('reject-meeting-request', function (userid, message) {
                    io.sockets.to(userid.toString()).emit('reject-meeting-request', message);
                });
                emitter.on('cancel-meeting-request', function (userid, message) {
                    io.sockets.to(userid.toString()).emit('cancel-meeting-request', message);
                });
                emitter.on('meeting-request-started', function (userid, message) {
                    io.sockets.to(userid.toString()).emit('meeting-request-started', message);
                });
                emitter.on('meeting-ended', function (userid, message) {
                    io.sockets.to(userid.toString()).emit('meeting-ended', message);
                });
            }
            isFirst = false;
        });
    } catch (err) {
    }
};