#!/bin/sh

if [ -n "${UMASK}" ]; then
    umask "${UMASK}"
fi

if [ -r /etc/vaultwarden.sh ]; then
    . /etc/vaultwarden.sh
elif [ -r /etc/termivault_rs.sh ]; then
    echo "### You are using the old /etc/termivault_rs.sh script, please migrate to /etc/vaultwarden.sh ###"
    . /etc/termivault_rs.sh
fi

if [ -d /etc/vaultwarden.d ]; then
    for f in /etc/vaultwarden.d/*.sh; do
        if [ -r "${f}" ]; then
            . "${f}"
        fi
    done
elif [ -d /etc/termivault_rs.d ]; then
    echo "### You are using the old /etc/termivault_rs.d script directory, please migrate to /etc/vaultwarden.d ###"
    for f in /etc/termivault_rs.d/*.sh; do
        if [ -r "${f}" ]; then
            . "${f}"
        fi
    done
fi

exec /vaultwarden "${@}"
