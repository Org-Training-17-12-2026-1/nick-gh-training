#!/bin/sh
echo "greeting=hello $1 from docker" >> "$GITHUB_OUTPUT"
echo "hello $1 from docker"
