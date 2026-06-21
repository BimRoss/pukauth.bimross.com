# Rancher-admin bootstrap manifests

These files need to be copied into `BimRoss/rancher-admin` at
`admin/apps/pukauth/` once, before the first deploy can land. The
`gitops-release` reusable workflow bumps the image tag in `deployment.yaml`
on every tag push from this repo, but it cannot create the directory.

Bootstrap steps (one-time):

```sh
git clone git@github.com:BimRoss/rancher-admin.git
cd rancher-admin
git checkout -b bootstrap/pukauth
mkdir -p admin/apps/pukauth
cp /path/to/pukauth.bimross.com/deploy/rancher-admin/*.yaml admin/apps/pukauth/
git add admin/apps/pukauth
git commit -m "bootstrap(pukauth): initial namespace + deployment + ingress + networkpolicy"
git push -u origin bootstrap/pukauth
gh pr create --base main --title "bootstrap(pukauth): initial manifests"
```

After merge, Fleet will reconcile and a release tag (`v0.1.0`) on the app
repo will land the first image.
