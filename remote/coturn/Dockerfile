FROM coturn/coturn:4.17.2-r0
COPY remote/coturn/turnserver.conf /etc/coturn/zopb.conf
COPY remote/coturn/entrypoint.sh /usr/local/bin/zopb-coturn
ENTRYPOINT ["/usr/local/bin/zopb-coturn"]
