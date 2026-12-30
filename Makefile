#
# Copyright (C) 2026
# Based on kiddin9/luci-theme-edge (Apache-2.0)
#

include $(TOPDIR)/rules.mk

PKG_NAME:=luci-theme-edge-dark
PKG_VERSION:=1.0.1
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0

LUCI_TITLE:=Edge Dark Theme
LUCI_DEPENDS:=
LUCI_PKGARCH:=all

define Package/luci-theme-edge-dark/prerm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] && exit 0
uci -q delete luci.themes.EdgeDark
if [ "$$(uci -q get luci.main.mediaurlbase)" = "/luci-static/edge-dark" ]; then
	if [ -n "$$(uci -q get luci.themes.Edge)" ]; then
		uci -q set luci.main.mediaurlbase=/luci-static/edge
	else
		uci -q set luci.main.mediaurlbase=/luci-static/bootstrap
	fi
fi
uci -q commit luci
rm -rf /tmp/luci-indexcache* /tmp/luci-modulecache/* /var/luci-indexcache* /var/luci-modulecache/* 2>/dev/null
exit 0
endef

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
