set -e
for m in moonGift-7 balanced-7 moon-7 need-7 once-7 moon-20 moon-35; do
 node repeat.mjs "$PWD/web" 70-$m &
 pid=$!
 node repeat.mjs "$PWD/base" 90-$m
 wait "$pid"
done
